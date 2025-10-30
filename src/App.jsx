import React from 'react'

const App = () => {
    const foods = [
        {
            id: 1,
            namefood: 'Pancake',
            title: 'รายระเอียด',
            button: 'btn btn-outline-primary rounded-pill',
            img: '/public/images/pancake1.jpg'
        },
        {
            id: 2,
            namefood: 'Test2',
            title: 'รายระเอียด',
            button: 'btn btn-outline-secondary rounded-pill',
            img: '/public/images/pancake1.jpg'
        },
        {
            id: 3,
            namefood: 'Test2',
            title: 'รายระเอียด',
            button: 'btn btn-outline-danger rounded-pill',
            img: '/public/images/pancake1.jpg'
        },
        {
            id: 4,
            namefood: 'Test2',
            title: 'รายระเอียด',
            button: 'btn btn-outline-success rounded-pill',
            img: '/public/images/pancake1.jpg'
        },
        {
            id: 5,
            namefood: 'Test2',
            title: 'รายระเอียด',
            button: 'btn btn-outline-warning rounded-pill',
            img: '/images/pancake1.jpg',
        }
    ]

    return (
        <>
            <div className='row'>
                <h2 className='text-light text-center mt-5'>อาหาร</h2>
                {foods.map(food => (
                    <div key={food.id} className='cardstyle col-auto'>
                        <img src={food.img} alt="" className='img-fluid object-fit-cover' />
                        <div className='text-light'>
                        <p>{food.namefood}</p> <p>{food.title}</p>
                        </div>
                        <button className={food.button}>ดูรายระเอียด</button>
                    </div>
                ))}
            </div>
        </>
    )
}

export default App
