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
                    rise: true,
                    id: 1,
                },
                {
                    name: "Sasha",
                    salary: 812300,
                    increase: true,
                    rise: false,
                    id: 2,
                },
                {
                    name: "lama",
                    salary: 8300,
                    increase: false,
                    rise: false,
                    id: 3,
                },
            ],
            term: "",
            filter: "all",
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
        if (name.length < 3 || !salary) {
            return;
        }
        const newPerson = {
            name: name,
            salary: salary,
            increase: false,
            rise: false,
            id: this.maxId,
        };
        this.setState(({ data }) => {
            return {
                data: [...data, newPerson],
            };
        });
    };

    onToggleProp = (id, prop) => {
        this.setState(({ data }) => ({
            data: data.map((item) => {
                if (item.id === id) {
                    return { ...item, [prop]: !item[prop] };
                }
                return item;
            }),
        }));
    };

    searchEmp = (items, term) => {
        if (term.length === 0) return items;

        return items.filter((item) => {
            return item.name.indexOf(term) > -1;
        });
    };

    onUpdateSearch = (term) => {
        this.setState({ term });
    };

    filterPost = (items, filter) => {
        switch (filter) {
            case "rise":
                return items.filter((item) => item.rise);
            case "moreThen1000":
                return items.filter((item) => item.salary > 1000);
            default:
                return items;
        }
    };

    onFilterSelect = (filter) => {
        this.setState({ filter });
    };

    render() {
        const { data, term, filter } = this.state;
        const emploees = this.state.data.length;
        const increased = this.state.data.filter(
            (item) => item.increase,
        ).length;
        const visibleData = this.filterPost(this.searchEmp(data, term), filter);
        return (
            <div className="app">
                <AppInfo emploees={emploees} increased={increased} />
                <div className="search-panel">
                    <SearchPanel onUpdateSearch={this.onUpdateSearch} />
                    <AppFilter
                        filter={filter}
                        onFilterSelect={this.onFilterSelect}
                    />
                </div>
                <EmployeesList
                    data={visibleData}
                    onDelete={this.deleteItem}
                    onToggleProp={this.onToggleProp}
                />
                <EmployeesAddForm onAdd={this.addItem} />
            </div>
        );
    }
}
