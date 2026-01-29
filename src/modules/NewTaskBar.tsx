import { useState } from 'react'
import { AddButton } from 'src/components/AddButton'
import { Input } from 'src/components/Input'
import { validateHeaderMax, validateHeaderMin } from 'src/utils/helpers'
import { useDispatch, useSelector } from 'react-redux'
import { addTask, uncompleteCount } from 'src/store/taskSlice'

import './styles.css'
// src/components/NewTaskBar.tsx
export const NewTaskBar = () => {
  const [value, setValue] = useState('')
  const dispatch = useDispatch()
  const uncomplete = useSelector(uncompleteCount)

  // ДОБАВЛЯЕМ: новый селектор для ясности
  const canAddNewTask = uncomplete < 10

  const handleAdd = () => {
    if (!validateHeaderMax(value)) {
      return
    }

    dispatch(addTask(value))
    setValue('')
  }

  const disabled =
    !validateHeaderMin(value) || !validateHeaderMax(value) || !canAddNewTask // Используем новый флаг

  return (
    <div className="new-task-bar">
      <Input
        value={value}
        onChange={(val) => setValue(val)}
        disabled={!canAddNewTask} // Более понятное условие
        disabledMessage={
          !canAddNewTask
            ? 'Нельзя завести больше 10 невыполненных задач. Завершите некоторые задачи.'
            : undefined
        }
      />
      <AddButton onClick={handleAdd} disabled={disabled} />
    </div>
  )
}
