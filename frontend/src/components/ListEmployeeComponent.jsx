import { useState, useEffect } from "react";
import { deleteEmployee as deleteEmployeeRequest, listEmployees } from "../services/EmployeeServices";
import { useNavigate } from "react-router-dom";

const ListEmployeeComponent = () => {
    const [employees, setEmployees] = useState([]);
    const [deleteError, setDeleteError] = useState("");
    const [deletingId, setDeletingId] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        getAllEmployees();
    }, []);

    async function getAllEmployees() {
        try {
            const response = await listEmployees();
            setEmployees(response.data);
        } catch (error) {
            console.error("Error fetching employees:", error);
        }
    }

    function addNewEmployee() {
        navigate("/add-employee");
    }

    function updateEmployee(id) {
        navigate(`/update-employee/${id}`);
    }

    async function handleDeleteEmployee(id) {
        setDeletingId(id);
        setDeleteError("");
        try {
            await deleteEmployeeRequest(id);
            await getAllEmployees();
        } catch (error) {
            console.error("Error deleting employee:", error);
            setDeleteError("Unable to delete employee. Please try again.");
        } finally {
            setDeletingId(null);
        }
    }

    return (
        <main className="employee-page">
            <h1 className="employee-title">List of Employees</h1>
            <button className="btn btn-primary mb-2" onClick={addNewEmployee}>Add Employee</button>

            {deleteError && <div className="alert alert-danger" role="alert">{deleteError}</div>}
            <div className="table-responsive">
                <table className="employee-table">
                    <thead>
                        <tr>
                            <th>Employee Id</th>
                            <th>Employee First Name</th>
                            <th>Employee Last Name</th>
                            <th>Employee Email Id</th>
                            <th>Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {
                            employees.map(employee =>
                                <tr key={employee.id}>
                                    <td>{employee.id}</td>
                                    <td>{employee.firstName}</td>
                                    <td>{employee.lastName}</td>
                                    <td>{employee.email}</td>
                                    <td>
                                        <div className="employee-actions">
                                            <button
                                                className="btn btn-info btn-sm"
                                                onClick={() => updateEmployee(employee.id)}
                                                aria-label={`Update ${employee.firstName} ${employee.lastName}`}
                                            >
                                                Update
                                            </button>
                                            <button
                                                className="btn btn-danger btn-sm"
                                                onClick={() => handleDeleteEmployee(employee.id)}
                                                disabled={deletingId === employee.id}
                                                aria-label={`Delete ${employee.firstName} ${employee.lastName}`}
                                            >
                                                {deletingId === employee.id ? "Deleting..." : "Delete"}
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            )
                        }
                    </tbody>
                </table>
            </div>
        </main>
    )
}

export default ListEmployeeComponent