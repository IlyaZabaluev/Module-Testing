import { render, screen, fireEvent } from '@testing-library/react'
import { Provider } from 'react-redux'
import { App } from 'src/App'
import { store } from 'src/store/configureStore'

describe('Список задач', () => {
  beforeEach(() => {
    Storage.prototype.clear = jest.fn()
  })
  // не содержит выполненные задачи
  // после нажатия на кнопку фильтрации
  it('с включенным фильтром', async () => {
    render(
      <Provider store={store}>
        <App />
      </Provider>,
    )

    const input = screen.getByPlaceholderText(
      /например, введите "купить молоко"/i,
    )
    const addButton = screen.getByRole('button', {
      name: /добавить/i,
    })

    fireEvent.change(input, { target: { value: 'Невыполненная задача 1' } })
    fireEvent.click(addButton)

    fireEvent.change(input, { target: { value: 'Выполненная задача' } })
    fireEvent.click(addButton)

    fireEvent.change(input, { target: { value: 'Невыполненная задача 2' } })
    fireEvent.click(addButton)

    const taskCheckboxes = screen.getAllByRole('checkbox')
    fireEvent.click(taskCheckboxes[1])

    const filterButton = screen.getByRole('button', {
      name: /скрыть выполненные/i,
    })
    fireEvent.click(filterButton)

    expect(screen.queryByText('Выполненная задача')).not.toBeInTheDocument()
    expect(screen.getByText('Невыполненная задача 1')).toBeInTheDocument()
    expect(screen.getByText('Невыполненная задача 2')).toBeInTheDocument()

    fireEvent.click(filterButton)
  })

  // показывает как выполненные, так и не выполненные задачи
  // после повторного нажатия на кнопку фильтрации
  it('с выключенным фильтром', async () => {
    render(
      <Provider store={store}>
        <App />
      </Provider>,
    )

    const input = screen.getByPlaceholderText(
      /например, введите "купить молоко"/i,
    )
    const addButton = screen.getByRole('button', {
      name: /добавить/i,
    })

    // Только ДВЕ задачи для этого теста
    fireEvent.change(input, { target: { value: 'Активная задача' } })
    fireEvent.click(addButton)

    fireEvent.change(input, { target: { value: 'Завершенная задача' } })
    fireEvent.click(addButton)

    // Проверяем что обе задачи добавлены
    expect(screen.getByText('Активная задача')).toBeInTheDocument()
    expect(screen.getByText('Завершенная задача')).toBeInTheDocument()

    // Отмечаем "Завершенная задача" как выполненную
    const completedTaskCheckbox = screen.getByLabelText('Завершенная задача')
    fireEvent.click(completedTaskCheckbox)

    // Находим кнопку фильтра (должна быть "Скрыть выполненные")
    const filterButton = screen.getByRole('button', {
      name: /(скрыть|показать) выполненные/i,
    })

    // Включаем фильтр
    fireEvent.click(filterButton)

    // Проверяем что "Завершенная задача" скрыта
    expect(screen.queryByText('Завершенная задача')).not.toBeInTheDocument()

    // Проверяем что "Активная задача" видна
    expect(screen.getByText('Активная задача')).toBeInTheDocument()

    // Выключаем фильтр
    fireEvent.click(filterButton)

    // Проверяем что обе задачи снова видны
    expect(screen.getByText('Активная задача')).toBeInTheDocument()
    expect(screen.getByText('Завершенная задача')).toBeInTheDocument()
  })

  it('сохраняет состояние фильтра при перезагрузке страницы', async () => {
    // Как пользователь, я хочу, чтобы состояние фильтрации сохранялось
    // при обновлении страницы, чтобы не настраивать фильтр заново

    const { unmount } = render(
      <Provider store={store}>
        <App />
      </Provider>,
    )

    const input = screen.getByPlaceholderText(
      /например, введите "купить молоко"/i,
    )
    const addButton = screen.getByRole('button', {
      name: /добавить/i,
    })

    fireEvent.change(input, { target: { value: 'Новая задача' } })
    fireEvent.click(addButton)

    fireEvent.change(input, { target: { value: 'Сделанная задача' } })
    fireEvent.click(addButton)

    // Отмечаем задачу выполненной
    // const taskCheckboxes = screen.getAllByRole('checkbox')
    // fireEvent.click(taskCheckboxes[1])

    const completedTaskCheckbox = screen.getByLabelText('Сделанная задача')
    fireEvent.click(completedTaskCheckbox)

    // Включаем фильтр
    const filterButton = screen.getByRole('button', {
      name: /скрыть выполненные/i,
    })
    fireEvent.click(filterButton)

    // Проверяем, что фильтр активен
    expect(screen.queryByText('Сделанная задача')).not.toBeInTheDocument()

    // Симулируем перезагрузку страницы (размонтируем и монтируем заново)
    unmount()

    render(
      <Provider store={store}>
        <App />
      </Provider>,
    )

    // Проверяем, что состояние фильтра сохранилось
    expect(screen.queryByText('Сделанная задача')).not.toBeInTheDocument()
    expect(screen.getByText('Новая задача')).toBeInTheDocument()

    // Проверяем, что кнопка показывает правильное состояние
    expect(
      screen.getByRole('button', { name: /(скрыть|показать) выполненные/i }),
    ).toBeInTheDocument()
  })
})
