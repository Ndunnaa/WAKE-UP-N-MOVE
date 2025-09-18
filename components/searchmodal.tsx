import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, X } from "lucide-react";

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const SearchModal = ({ isOpen, onClose }: SearchModalProps) => {
  const [searchQuery, setSearchQuery] = useState("");

  const searchSuggestions = [
    "Personal Training Sessions",
    "Meal Plans",
    "Workout Equipment",
    "Fitness Programs",
    "Nutrition Coaching",
    "WUNM Merchandise",
  ];

  const handleSearch = (query: string) => {
    const trimmedQuery = query.trim();
    if (!trimmedQuery) return;

    console.log("Searching for:", trimmedQuery);
    onClose(); // close the modal
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[600px] bg-black/95 text-white border-white/20">
        <DialogHeader>
          <DialogTitle className="flex items-center justify-between">
            <span>Search WUNM</span>
            <Button variant="ghost" size="icon" onClick={onClose}>
              <X className="h-4 w-4" />
            </Button>
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-1">
          {/* Search input with clickable icon */}
          <div className="relative w-full">
            <Input
              placeholder="Search for programs, merchandise, or nutrition plans..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  handleSearch(searchQuery);
                }
              }}
              className="pl-10 bg-white/10 border-white/20 text-white placeholder:text-gray-400"
            />
            <button
              type="button"
              onClick={() => handleSearch(searchQuery)}
              className="absolute left-2 top-1/2 -translate-y-1/2 p-1 text-gray-400 hover:text-white focus:outline-none"
              aria-label="Search"
            >
              <Search className="w-5 h-5 sm:w-4 sm:h-4" />
            </button>
          </div>

          {/* Show suggestions if input is empty */}
          {!searchQuery && (
            <div>
              <h3 className="text-sm font-medium text-gray-300 mb-3">
                Popular Searches
              </h3>
              <div className="space-y-2">
                {searchSuggestions.map((suggestion, index) => (
                  <button
                    key={index}
                    onClick={() => handleSearch(suggestion)}
                    className="block w-full text-left px-3 py-2 text-sm text-gray-200 hover:bg-white/10 rounded-md transition-colors"
                    aria-label={`Search for ${suggestion}`}
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default SearchModal;
