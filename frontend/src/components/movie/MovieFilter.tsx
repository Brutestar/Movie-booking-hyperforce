import { Search } from "lucide-react";

interface Props {
  search: string;
  onSearchChange: (value: string) => void;
  language: string;
  languages: string[];
  onLanguageChange: (value: string) => void;
}

export default function MovieFilter({ search, onSearchChange, language, languages, onLanguageChange }: Props) {
  return <div className="filters">
    <label className="search"><Search size={18} /><input type="search" aria-label="Search movies" placeholder="Search movies" value={search} onChange={(event) => onSearchChange(event.target.value)} /></label>
    <select aria-label="Language" value={language} onChange={(event) => onLanguageChange(event.target.value)}>
      <option value="">All languages</option>
      {languages.map((option) => <option key={option}>{option}</option>)}
    </select>
  </div>;
}
