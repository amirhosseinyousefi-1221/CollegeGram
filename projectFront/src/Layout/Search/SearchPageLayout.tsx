import ProfileLayout from "@/Layout/Profile/ProfileLayout";
import { Input } from "@/Components/ui/input";
import clsx from "clsx";
import { useSearchStore } from "@/Stores/SearchPageStore";
import SearchUserContainer from "@/Pages/Search/SearchUserPage";
import SearchPostContainer from "@/Pages/Search/SearchPostPage";
import { useEffect, useState } from "react";
import { usePostQueryMutation } from "@/Pages/Search/api/usePostQueryMutation";
import { useGetSearchHistory } from "@/Pages/Search/api/useGetSearchHistory";
import { useGetSearchSuggestions } from "@/Pages/Search/api/useGetSuggestQuery";
import person from "@/Assets/Images/person.svg";
import { Search } from "lucide-react";
import { useDebounce } from "@/Hooks/useDebounce";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/Components/ui/popover";
import { NavLink } from "react-router-dom";

export default function SearchPageLayout() {
  const searchState = useSearchStore((state) => state.searchState);
  const setSearchState = useSearchStore((state) => state.setSearchState);

  const [query, setQuery] = useState<string>("");
  const debouncedQuery = useDebounce(query, 500);
  const { data: suggestionData, isSuccess: suggestSuccess } =
    useGetSearchSuggestions(debouncedQuery);

  const { data: searchHistory } = useGetSearchHistory();

  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [photos, setPhotos] = useState<string[]>([]);
  const [history, setHistory] = useState<string[]>([]);

  const [showDropdown, setShowDropdown] = useState(false);

  useEffect(() => {
    if (searchHistory?.data?.searchHistory) {
      setHistory(searchHistory.data.searchHistory.slice(0, 5));
    }
  }, [searchHistory]);

  const { mutate: postQuery } = usePostQueryMutation();

  useEffect(() => {
    if (suggestSuccess && suggestionData?.data?.usersInfo?.data) {
      const usernames = suggestionData.data.usersInfo.data.map(
        (sug) => sug.username
      );
      const photos = suggestionData.data.usersInfo.data.map(
        (sug) => sug.profilePhoto ?? person
      );
      setSuggestions(usernames);
      setPhotos(photos);
    }
  }, [suggestionData, suggestSuccess]);
  return (
    <ProfileLayout>
      <div className="flex flex-col gap-12 sm:mr-18 w-full sm:items-start items-center ">
        <Popover open={showDropdown} onOpenChange={setShowDropdown}>
          <PopoverTrigger asChild>
            <div className="flex rounded-4xl bg-white gap-2.5 py-2.5 pl-4 pr-3 w-90 items-center sm:justify-start justify-center">
              <Input
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setShowDropdown(!!query);
                }}
                autoComplete="off"
                placeholder="جستجو در افراد، تگ‌ها، واژه‌ها و..."
                className="text-[direction:rtl] border-none outline-none ring-0 focus:outline-none focus:ring-0 shadow-none hover:cursor-pointer"
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    query && postQuery(query);
                    setShowDropdown(false);
                  }
                }}
              />
              <Search
                className="hover:cursor-pointer"
                onClick={() => {
                  postQuery(query);
                }}
              />
            </div>
          </PopoverTrigger>
          <PopoverContent
            className="w-80 rounded-l-4xl rounded-br-4xl rounded-tr-none pr-8"
            onOpenAutoFocus={(e) => e.preventDefault()}
          >
            <div className="flex flex-col items-end">
              {/* Suggestions Section */}
              {suggestions.length > 0 && (
                <div className="flex flex-col items-end w-full">
                  {suggestions.map((s, i) => (
                    <NavLink to={`/profile/${s}`}>
                      <div
                        key={`suggest-${i}`}
                        className="cursor-pointer hover:bg-gray-100 p-2 rounded flex flex-row-reverse gap-4 w-full"
                      >
                        <img
                          src={photos[i] ? photos[i] : person}
                          className="w-8 h-8 aspect-square rounded-full"
                        />
                        <span>{s}</span>
                      </div>
                    </NavLink>
                  ))}
                </div>
              )}
              <div className="border w-full h-0"></div>
              {/* History Section */}
              {history.length > 0 && (
                <div className="flex flex-col gap-2 items-end w-full ">
                  {history.map((h, i) => (
                    <div
                      key={`history-${i}`}
                      className="cursor-pointer hover:bg-gray-100 p-2 rounded flex gap-4 items-center w-full flex-row-reverse pr-4"
                      onClick={() => {
                        setQuery(h);
                        postQuery(h);
                        setShowDropdown(false);
                      }}
                    >
                      <Search className="w-4 h-4 aspect-square rounded-full" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </PopoverContent>
        </Popover>

        <div className="flex gap-7 mr-4 ">
          <h1
            className={clsx("cursor-pointer text-xl font-bold", {
              "text-[#A5A5A5]": searchState === "Post",
              "text-[#191919]": searchState === "User",
            })}
            onClick={() => {
              setSearchState("User");
            }}
          >
            افراد
          </h1>
          <span>|</span>

          <h1
            className={clsx("cursor-pointer text-xl font-bold", {
              "text-[#A5A5A5]": searchState === "User",
              "text-[#191919]": searchState === "Post",
            })}
            onClick={() => {
              setSearchState("Post");
            }}
          >
            پست‌ها
          </h1>
        </div>

        {searchState === "User" ? (
          <SearchUserContainer debouncedQuery={debouncedQuery} />
        ) : (
          <SearchPostContainer debouncedQuery={debouncedQuery} />
        )}
      </div>
    </ProfileLayout>
  );
}
