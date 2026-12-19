import { useRef, useState, useEffect } from 'react'
import { addEmployee, getEmployee, updateEmployee } from '../services/EmployeeServices'
import { useNavigate, useParams } from 'react-router-dom'

const AddEmployee = () => {
    const navigate = useNavigate()
    const { id } = useParams()

    const [firstName, setFirstName] = useState('')
    const [lastName, setLastName] = useState('')
    const [email, setEmail] = useState('')
    const [errors, setErrors] = useState({})
    const [submitError, setSubmitError] = useState('')
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [isLoading, setIsLoading] = useState(Boolean(id))
    const emailInputRef = useRef(null)

    useEffect(() => {
        if (!id) return

        let isCurrent = true

        getEmployee(id)
            .then(response => {
                if (!isCurrent) return
                setSubmitError('')
                setFirstName(response.data.firstName)
                setLastName(response.data.lastName)
                setEmail(response.data.email)
            }).catch(error => {
                console.error('Error fetching employee:', error)
                if (isCurrent) {
                    setSubmitError('Unable to load employee details. Please try again.')
                }
            }).finally(() => {
                if (isCurrent) setIsLoading(false)
            })

        return () => {
            isCurrent = false
        }
    }, [id])

    function updateField(field, setValue, value) {
        setValue(value)
        setErrors(currentErrors => ({ ...currentErrors, [field]: '' }))
        setSubmitError('')
    }

    async function handleSubmit(event) {
        event.preventDefault()

        const validationErrors = {}
        if (!firstName.trim()) {
            validationErrors.firstName = 'First name is required.'
        }
        if (!lastName.trim()) {
            validationErrors.lastName = 'Last name is required.'
        }
        if (!email.trim()) {
            validationErrors.email = 'Email is required.'
        } else if (emailInputRef.current?.validity.typeMismatch) {
            validationErrors.email = 'Enter a valid email address.'
        }

        setErrors(validationErrors)
        setSubmitError('')
        if (Object.keys(validationErrors).length > 0) {
            return
        }

        setIsSubmitting(true)
        try {
            const employee = {
                firstName: firstName.trim(),
                lastName: lastName.trim(),
                email: email.trim(),
            }
            if (id) {
                await updateEmployee(id, employee)
            } else {
                await addEmployee(employee)
            }
            navigate('/employees')
        } catch (error) {
            console.error(id ? 'Error updating employee:' : 'Error adding employee:', error)
            setSubmitError(id
                ? 'Unable to update employee. Please try again.'
                : 'Unable to add employee. Please try again.')
        } finally {
            setIsSubmitting(false)
        }
    }

    function pageTitle() {
        if (id) {
            return <h2 className="text-center">Update Employee</h2>
        } else {
            return <h2 className="text-center">Add Employee</h2>
        }
    }

    return (
        <div className="container">
            <br /> <br />
            <div className="row">
                <div className="card col-md-6 offset-md-3 offset-md-3">
                    {pageTitle()}
                    <div className="card-body">
                        <form noValidate onSubmit={handleSubmit}>
                            <div className="form-group mb-2">
                                <label className="form-label" htmlFor="firstName">First Name:</label>
                                <input
                                    id="firstName"
                                    type="text"
                                    placeholder="Enter First Name"
                                    name="firstName"
                                    className="form-control"
                                    value={firstName}
                                    onChange={event => updateField('firstName', setFirstName, event.target.value)}
                                    required
                                    aria-invalid={Boolean(errors.firstName)}
                                    aria-describedby={errors.firstName ? 'firstName-error' : undefined}
                                />
                                {errors.firstName && <div id="firstName-error" className="invalid-feedback d-block">{errors.firstName}</div>}
                            </div>

                            <div className="form-group mb-2">
                                <label className="form-label" htmlFor="lastName">Last Name:</label>
                                <input
                                    id="lastName"
                                    type="text"
                                    placeholder="Enter Last Name"
                                    name="lastName"
                                    className="form-control"
                                    value={lastName}
                                    onChange={event => updateField('lastName', setLastName, event.target.value)}
                                    required
                                    aria-invalid={Boolean(errors.lastName)}
                                    aria-describedby={errors.lastName ? 'lastName-error' : undefined}
                                />
                                {errors.lastName && <div id="lastName-error" className="invalid-feedback d-block">{errors.lastName}</div>}
                            </div>

                            <div className="form-group mb-2">
                                <label className="form-label" htmlFor="email">Email:</label>
                                <input
                                    ref={emailInputRef}
                                    id="email"
                                    type="email"
                                    placeholder="Enter Email"
                                    name="email"
                                    className="form-control"
                                    value={email}
                                    onChange={event => updateField('email', setEmail, event.target.value)}
                                    required
                                    aria-invalid={Boolean(errors.email)}
                                    aria-describedby={errors.email ? 'email-error' : undefined}
                                />
                                {errors.email && <div id="email-error" className="invalid-feedback d-block">{errors.email}</div>}
                            </div>

                            {submitError && <div className="alert alert-danger" role="alert">{submitError}</div>}
                            <button type="submit" className="btn btn-success" disabled={isSubmitting || isLoading}>
                                {isLoading ? 'Loading...' : isSubmitting ? (id ? 'Updating...' : 'Saving...') : id ? 'Update' : 'Save'}
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default AddEmployee
