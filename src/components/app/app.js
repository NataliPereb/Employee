import "./app.css";
import { AppInfo } from "../app-info/app-info";
import { SearchPanel } from "../search-panel/search-panel";
import { AppFilter } from "../app-filter/app-filter";
import { EmployeesList } from "../employees-list/employees-list";
import { EmployeesAddForm } from "../employees-add-form/employees-add-form";

export const App = () => {
    const data = [
        {
            name: "Nata",
            salary: 11111111,
            increase: false,
            id: 1,
        },
        {
            name: "Sasha",
            salary: 812300,
            increase: true,
            id: 2,
        },
        {
            name: "lama",
            salary: 8300,
            increase: false,
            id: 3,
        },
    ];

    return (
        <div className="app">
            <AppInfo />
            <div className="search-panel">
                <SearchPanel />
                <AppFilter />
            </div>
            <EmployeesList data={data} />
            <EmployeesAddForm />
        </div>
    );
};
