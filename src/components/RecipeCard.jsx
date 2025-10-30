import { Heart, HeartOff } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const RecipeCard = ({ recipe, isFavorite, onToggleFavorite, onClick }) => {
  return (
    <Card 
      className="overflow-hidden transition-all duration-300 hover:shadow-lg cursor-pointer animate-fade-in group"
      onClick={onClick}
    >
      <div className="relative aspect-video overflow-hidden">
        <img
          src={recipe.strMealThumb}
          alt={recipe.strMeal}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
        />
        {onToggleFavorite && (
          <Button
            size="icon"
            variant={isFavorite ? "default" : "secondary"}
            className="absolute top-2 right-2 h-8 w-8 rounded-full opacity-90 hover:opacity-100"
            onClick={(e) => {
              e.stopPropagation();
              onToggleFavorite(recipe.idMeal);
            }}
          >
            {isFavorite ? (
              <Heart className="h-4 w-4 fill-current" />
            ) : (
              <HeartOff className="h-4 w-4" />
            )}
          </Button>
        )}
      </div>
      <CardContent className="p-4">
        <h3 className="font-semibold text-lg mb-2 line-clamp-2 text-foreground">
          {recipe.strMeal}
        </h3>
        <div className="flex gap-2 text-sm text-muted-foreground">
          {recipe.strCategory && (
            <span className="px-2 py-1 bg-muted rounded-md">
              {recipe.strCategory}
            </span>
          )}
          {recipe.strArea && (
            <span className="px-2 py-1 bg-muted rounded-md">
              {recipe.strArea}
            </span>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default RecipeCard;
