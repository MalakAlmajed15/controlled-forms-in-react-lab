// importing useState
import {useState} from 'react'

const Bookshelf = () => {
    // creating a books state variable to hold all books
    const [books, setBooks] = useState([
        { title: 'Fourth Wing', author: 'Rebecca Yarros' },
        { title: 'The Lion, the Witch and the Wardrobe', author: 'C.S. Lewis' }
    ])

    // creating a newBook state variable to handle the inputs for new book additions
    const [newBook, setNewBook] = useState({title:'', author: ''})

    const handleInputChange = (event) => {
        // first copy the form data using a variable called currentFormData
        // secondly, getting the inputName and the inputValue using (event.target.name, event.target.value)
        // thirdly, assing the inputName that is rrelated to a specific form to the inputValue
        // lastly, setting the formData to the current form data
        
        
        const currentFormData = {...newBook} // creating a copy of the newBook object
        const inputName = event.target.name 
        const inputValue = event.target.value
        currentFormData[inputName] = inputValue // updating only the field the user currently editing
        setNewBook(currentFormData) // setting the new state to the updated object
        console.log(formData)

        // or 
        // setNewBook({...newBook, [event.target.name] : event.target.value})
    }

    const handleSubmit = (event) => {
        event.preventDefault() // to stop the default form submission action
        setBooks({...books, newBook}) // ??
        setNewBook({title: '', author: ''}) // ??
    }

    return (
        <div className="bookshelfDiv">
            <div className="formDiv">
                <h3>Add a Book</h3>
                <form>
                    <label>Title:</label>
                    <input value={newBook.title} onChange={handleInputChange}></input>
                    <label>Author:</label>
                    <input value={newBook.author} onChange={handleInputChange}></input>
                    <button onSubmit={handleSubmit}>Add Book</button>
                </form>
            </div>
            <div className="bookCardsDiv">{/* Book cards will display here */}</div>
        </div>
    )
}

export default Bookshelf

