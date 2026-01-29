import React from 'react'
import { render, screen, fireEvent } from '@testing-library/react'
import { Provider } from 'react-redux'
import { configureStore } from '@reduxjs/toolkit'
import taskListReducer from 'src/store/taskSlice'
import { NewTaskBar } from 'src/modules/NewTaskBar'

describe('Интеграционный тест: лимит 10 невыполненных задач', () => {
  it('блокирует поле ввода при 10 невыполненных задачах', () => {
    const initialState = {
      taskList: {
        list: Array.from({ length: 10 }, (_, i) => ({
          id: `task-${i}`,
          header: `Задача ${i + 1}`,
          done: false,
        })),
        notification: '',
        hideCompleted: false,
      },
    }

    const store = configureStore({
      reducer: { taskList: taskListReducer },
      preloadedState: initialState,
    })

    render(
      <Provider store={store}>
        <NewTaskBar />
      </Provider>,
    )

    // Проверяем блокировку
    const input = screen.getByRole('textbox')
    expect(input).toBeDisabled()
  })

  it('разблокирует поле ввода при 9 невыполненных задачах', () => {
    const initialState = {
      taskList: {
        list: Array.from({ length: 9 }, (_, i) => ({
          id: `task-${i}`,
          header: `Задача ${i + 1}`,
          done: false,
        })),
        notification: '',
        hideCompleted: false,
      },
    }

    const store = configureStore({
      reducer: { taskList: taskListReducer },
      preloadedState: initialState,
    })

    render(
      <Provider store={store}>
        <NewTaskBar />
      </Provider>,
    )

    // Проверяем, что поле НЕ заблокировано
    const input = screen.getByRole('textbox')
    expect(input).not.toBeDisabled()
  })
})
