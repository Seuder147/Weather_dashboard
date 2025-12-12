import {FC} from "react";

interface Props {
    city: string;
    onChange: (value: string) => void;
    onSearch: () => void;
}
// Component to handle user input for city and trigger search
export const SearchBar: FC<Props> = ({ city, onChange, onSearch }) => (
    <div className="search-bar">
        <input
            value={city}
            onChange={(e) => onChange(e.target.value)}
            placeholder="Enter city..."
            className="border p-2 rounded w-full"
        />
        <button
            onClick={onSearch}
            className="bg-blue-600 text-white px-4 rounded"
        >
            Search
        </button>
    </div>
);