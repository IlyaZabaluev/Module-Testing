import { useDispatch, useSelector } from 'react-redux'
import { Empty } from 'src/components/Empty'
import { List } from 'src/components/List'
import {
  deleteTask,
  taskCompleted,
  tasksSelector,
  toggleTask,
} from 'src/store/taskSlice'
import { TaskFilter } from './TaskFilter'

export const TaskList = () => {
  const items = useSelector(tasksSelector)
  const hideCompleted = useSelector(taskCompleted)

  const dispatch = useDispatch()

  const handleDelete = (id: Task['id']) => {
    dispatch(deleteTask(id))
  }

  const handleToggle = (id: Task['id']) => {
    dispatch(toggleTask(id))
  }

  const filteredItems = hideCompleted
    ? items.filter((item) => !item.done)
    : items

  return (
    <>
      <TaskFilter />
      <>
        {filteredItems.length > 0 ? (
          <List
            items={filteredItems}
            onDelete={handleDelete}
            onToggle={handleToggle}
          />
        ) : (
          <Empty />
        )}
      </>
    </>
  )
}
