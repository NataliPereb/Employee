import "./app.css";
import { AppInfo } from "../app-info/app-info";
import { SearchPanel } from "../search-panel/search-panel";
import { AppFilter } from "../app-filter/app-filter";
import { EmployeesList } from "../employees-list/employees-list";
import { EmployeesAddForm } from "../employees-add-form/employees-add-form";
import { Component } from "react";

export class App extends Component {
    constructor(props) {
        super(props);
        this.maxId = 3;
        this.state = {
            data: [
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
            ],
        };
    }

    deleteItem = (id) => {
        this.setState(({ data }) => {
            return {
                data: data.filter((item) => item.id !== id),
            };
        });
    };

    addItem = (name, salary) => {
        this.maxId = this.maxId + 1;
        const newPerson = {
            name: name,
            salary: salary,
            increase: false,
            id: this.maxId,
        };
        this.setState(({ data }) => {
            return {
                data: [...data, newPerson],
            };
        });
    };

    render() {
        return (
            <div className="app">
                <AppInfo />
                <div className="search-panel">
                    <SearchPanel />
                    <AppFilter />
                </div>
                <EmployeesList
                    data={this.state.data}
                    onDelete={this.deleteItem}
                />
                <EmployeesAddForm onAdd={this.addItem} />
            </div>
        );
    }
}
