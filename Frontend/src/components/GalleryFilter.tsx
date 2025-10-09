import { useState } from "react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";

interface GalleryFilterProps {
  categories: string[];
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
}

export function GalleryFilter({ 
  categories, 
  selectedCategory, 
  onCategoryChange 
}: GalleryFilterProps) {
  return (
    <div className="flex flex-wrap gap-3 justify-center mb-12">
      <Button
        variant={selectedCategory === "All" ? "default" : "outline"}
        onClick={() => onCategoryChange("All")}
        className={`transition-all duration-300 ${
          selectedCategory === "All"
            ? "bg-primary text-primary-foreground"
            : "border-accent text-accent hover:bg-accent hover:text-primary"
        }`}
      >
        All Artworks
        <Badge variant="secondary" className="ml-2">
          {categories.length}
        </Badge>
      </Button>
      
      {categories.map((category) => (
        <Button
          key={category}
          variant={selectedCategory === category ? "default" : "outline"}
          onClick={() => onCategoryChange(category)}
          className={`transition-all duration-300 ${
            selectedCategory === category
              ? "bg-primary text-primary-foreground"
              : "border-accent text-accent hover:bg-accent hover:text-primary"
          }`}
        >
          {category}
        </Button>
      ))}
    </div>
  );
}