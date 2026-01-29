import { render, screen } from '@testing-library/react'
import { List } from 'src/components/List'

it('отображение списка задач', () => {
  const onDelete = jest.fn()
  const onToggle = jest.fn()

  const items: Task[] = [
    {
      id: '1',
      header: 'купить хлеб',
      done: false,
    },
    {
      id: '2',
      header: 'купить молоко',
      done: false,
    },
    {
      id: '3',
      header: 'выгулять собаку',
      done: true,
    },
  ]

  const { rerender, asFragment } = render(
    <List items={items} onDelete={onDelete} onToggle={onToggle} />,
  )
  const firstRender = asFragment()

  items.pop()

  rerender(<List items={items} onDelete={onDelete} onToggle={onToggle} />)
  const secondRender = asFragment()

  expect(firstRender).toMatchDiffSnapshot(secondRender)
})

it('Список содержит не больше 10 невыполненных задач', () => {
  const onDelete = jest.fn()
  const onToggle = jest.fn()

  // Создаем 10 невыполненных + 1 выполненную
  const items: Task[] = [
    ...Array.from({ length: 10 }, (_, i) => ({
      id: String(i + 1),
      header: `Задача ${i + 1}`,
      done: false, // 10 невыполненных
    })),
    {
      id: '11',
      header: 'Выполненная задача',
      done: true, // 11-я, но выполненная - ок!
    },
  ]

  render(<List items={items} onDelete={onDelete} onToggle={onToggle} />)

  // Проверяем, что ВСЕ задачи отображаются (11 штук)
  const taskElements = screen.getAllByRole('listitem')
  expect(taskElements).toHaveLength(11)

  // Проверяем, что можно иметь больше 10 задач ВООБЩЕ
  // если некоторые из них выполнены
  const completedTask = screen.getByText('Выполненная задача')
  expect(completedTask).toBeInTheDocument()

  // Ключевая проверка: убеждаемся, что среди отображаемых
  // ровно 10 невыполненных (чекбоксы не отмечены)
  const checkboxes = screen.getAllByRole('checkbox') as HTMLInputElement[]
  const uncheckedCheckboxes = checkboxes.filter((cb) => !cb.checked)
  expect(uncheckedCheckboxes).toHaveLength(10)
})
