import React, { useState, useEffect } from 'react'
import './Editor.css'
import Button from './Button'
import EmotionItem from './EmotionItem'
import { useNavigate } from 'react-router-dom'
import { emotionList } from '../util/contants'

const getStringedDate = (date) => {
    let year = date.getFullYear()
    let month = date.getMonth() + 1
    let day = date.getDate()

    if (month < 10) month = `0${month}`
    if (day < 10) day = `0${day}`

    return `${year}-${month}-${day}`
}

const Editor = ({ initData, onSubmit }) => {
    const nav = useNavigate()

    const [input, setInput] = useState({
        createdDate: new Date(),
        emotionId: 3,
        content: ""
    })

    useEffect(() => {
        if (initData) {
            setInput({
                ...initData,
                createdDate: new Date(initData.createdDate)
            })
        }
    }, [initData])

    const onChangeInput = (e) => {
        let name = e.target.name
        let value = e.target.value

        if (name === 'createdDate') {
            value = new Date(`${value}T00:00:00`)
        }

        setInput({
            ...input,
            [name]: value
        })
    }

    const onSubmitButtonClick = () => {
        onSubmit(input)
    }

    return (
        <div className="Editor">
            <section className="date-section">
                <h4>오늘의 날짜</h4>
                <input
                    type="date"
                    name="createdDate"
                    value={getStringedDate(input.createdDate)}
                    onChange={onChangeInput}
                />
            </section>

            <section className="emotion-section">
                {emotionList.map((item) => (
                    <EmotionItem
                        key={item.emotionId}
                        {...item}
                        isSelected={item.emotionId === input.emotionId}
                        onClick={() =>
                            onChangeInput({
                                target: {
                                    name: 'emotionId',
                                    value: item.emotionId
                                }
                            })
                        }
                    />
                ))}
            </section>

            <section className="content-section">
                <h4>오늘의 일기</h4>
                <textarea
                    name="content"
                    value={input.content}
                    onChange={onChangeInput}
                />
            </section>

            <section className="button-section">
                <Button
                    text="취소하기"
                    onClick={() => nav(-1)}
                />
                <Button
                    text="작성완료"
                    type="POSITIVE"
                    onClick={onSubmitButtonClick}
                />
            </section>
        </div>
    )
}

export default Editor