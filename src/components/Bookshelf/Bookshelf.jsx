// importing useState
import {useState} from 'react'
// import '/src/App.css'

const Bookshelf = () => {
    // creating a books state variable to hold all books
    const [books, setBooks] = useState([])

    // creating a newBook state variable to handle the inputs for new book additions
    const [newBook, setNewBook] = useState({title:'', author: ''})

    const handleInputChange = (event) => {
        // first copy the form data using a variable called currentFormData
        // secondly, getting the inputName and the inputValue using (event.target.name, event.target.value)
        // thirdly, assing the inputName that is related to a specific form to the inputValue
        // lastly, setting the formData to the current form data
        
        const currentFormData = {...newBook} // creating a copy of the newBook object
        const inputName = event.target.name 
        const inputValue = event.target.value
        currentFormData[inputName] = inputValue // updating only the field the user currently editing
        setNewBook(currentFormData) // setting the new state to the updated object
        console.log(currentFormData)

        // or 
        // setNewBook({...newBook, [event.target.name] : event.target.value})
    }

    const handleSubmit = (event) => {
        event.preventDefault() // to stop the default form submission action
        setBooks([...books, newBook]) 
        setNewBook({title: '', author: ''}) 
        console.log('form submitted')
    }

    return (
        <>
            <div className="bookshelfDiv">
            <div className="formDiv">
                <h3>Add a Book</h3>
                <form onSubmit={handleSubmit}>
                    <label>Title:</label>
                    <input value={newBook.title} name='title' onChange={handleInputChange}></input>
                    <label>Author:</label>
                    <input value={newBook.author} name='author' onChange={handleInputChange}></input>
                    <br/>
                    <button type='submit'>Add Book</button>
                </form>
            </div>
            <div className="bookCardsDiv">
                {books.map(book => (
                    <div key={book.title}>
                        <h3>{book.title}</h3>
                        <h3>{book.author}</h3>
                    </div>
                ))}
            </div>
        </div>
        </>
    )
}

export default Bookshelf

