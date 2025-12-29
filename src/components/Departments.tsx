import { Link } from "react-router-dom";
import "./Departments.css"
const departments = [
    "Electronics",
    "Clothing",
    "Home",
    "Sports",
    "Books",
    "Pets",
    "Garden",
    "Automotive",
    "Baby",
    "Smart Home"
]

function Departments() {
    return (
        <div className="departments-page">
            <h2>Shop By Department</h2>

            <div className="departments-grid">
                {departments.map((dept) =>
                (
                    <Link key={dept}
                        to={`/products/${dept.toLowerCase().replace(" ", "-")}`}
                        className="department-card">
                        {dept}
                    </Link>

                ))}
            </div>
        </div>
    );
}

export default Departments;