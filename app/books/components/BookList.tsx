import { getBooks } from "../../actions/getBooks";
import BookCard from "./BookCard";

export default async function BookList() {
    const books = await getBooks();
    return (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {books.map((book) => (
                <BookCard key={book.id} book={book} />
            ))}
        </div>
    );
}
