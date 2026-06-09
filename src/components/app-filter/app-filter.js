import "./app-filter.css";

export const AppFilter = ({ filter, onFilterSelect }) => {
    const buttonsDAta = [
        { name: "all", label: "Вcе сотрудники" },
        { name: "rise", label: "На повышение" },
        { name: "moreThen1000", label: "З/П больше 1000$" },
    ];

    const buttons = buttonsDAta.map(({ name, label }) => {
        const active = filter === name;
        const clazz = active ? "btn-light" : "btn-outline-light";
        return (
            <button
                type="button"
                className={`btn ${clazz}`}
                key={name}
                onClick={() => onFilterSelect(name)}
            >
                {label}
            </button>
        );
    });

    return <div className="btn-group">{buttons}</div>;
};
