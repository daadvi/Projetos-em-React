

interface ITodoItemProps {
    id: string;
    label: string;
    complete: boolean;

    onRemove(): void;
    onComplete(): void;
}
export const TodoItem = ({ id, label, complete, onComplete, onRemove, }: ITodoItemProps) => {
    return(
    <li key={id}>

              {label}

              {complete ? ' (completo) ' : ''}

              <button onClick={onComplete}>complete</button>

              <button onClick={onRemove}>-</button>

    </li>
    )
}