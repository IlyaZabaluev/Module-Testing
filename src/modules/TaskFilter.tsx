import { useDispatch, useSelector } from 'react-redux'
import { taskCompleted, toggleFilter } from 'src/store/taskSlice'

export const TaskFilter = () => {
  const dispatch = useDispatch()

  const hideCompleted = useSelector(taskCompleted)

  const handleFilterToggle = () => {
    dispatch(toggleFilter())
  }

  return (
    <div>
      <button onClick={handleFilterToggle}>
        {hideCompleted ? 'Показать выполненные' : 'Скрыть выполненные'}
      </button>
    </div>
  )
}
