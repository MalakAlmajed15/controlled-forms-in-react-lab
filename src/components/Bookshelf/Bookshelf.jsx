// importing useState
import {useState} from 'react'

const Bookshelf = () => {
    // creating a books state variable to hold all books
    const [books, setBooks] = useState([])

    // creating a newBook state variable to handle the inputs for new book additions
    const [newBook, setNewBook] = useState({title:'', author: ''})

    const handleInputChange = (event) => {
        
        const currentFormData = {...newBook} // creating a copy of the newBook object
        const inputName = event.target.name 
        const inputValue = event.target.value
        currentFormData[inputName] = inputValue // updating only the field the user currently editing
        setNewBook(currentFormData)
        console.log(currentFormData)

        // or 
        // setNewBook({...newBook, [event.target.name] : event.target.value})
    }

    const handleSubmit = (event) => {
        event.preventDefault() // to stop the default form submission action
        if (!newBook.title.trim() || !newBook.author.trim()) return // to prevent empty input
        setBooks([...books, newBook]) 
        setNewBook({title: '', author: ''}) 
        console.log('form submitted')
    }

    return (
        <>
            <div className='bookshelfDiv'>
            <div className='formDiv'>
                <h3>Add a Book</h3>
                <form className='bookForm' onSubmit={handleSubmit}>
                    <label htmlFor='title'>Title:</label>
                    <input className='bookInput' id='title' value={newBook.title} name='title' onChange={handleInputChange} type='text' required></input>
                    <label htmlFor='author'>Author:</label>
                    <input className='authorInput' id='author' value={newBook.author} name='author' onChange={handleInputChange} type='text' required></input>
                    <br/>
                    <button className='submitBtn' type='submit'>Add Book</button>
                </form>
            </div>
            <div className='bookCardsDiv'>
                {books.map((book, index) => (
                    <div className='bookCard' key={index}>
                        <h3 className='bookTitle'>{book.title}</h3>
                        <p className='bookAuthor'>{book.author}</p>
                    </div>
                ))}
            </div>
        </div>
        </>
    )
}

export default Bookshelf

