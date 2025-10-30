import { useState, useEffect } from "react";
import { Search, ChefHat, Heart } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import RecipeCard from "@/components/RecipeCard";
import RecipeDetail from "@/components/RecipeDetail";
import { useToast } from "@/hooks/use-toast";

const Index = () => {
  const [recipes, setRecipes] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  // Fetch random recipes on mount
  useEffect(() => {
    fetchRandomRecipes();
  }, []);

  const fetchRandomRecipes = async () => {
    setLoading(true);
    try {
      // Fetch 8 random recipes
      const promises = Array(8).fill(null).map(() =>
        fetch("https://www.themealdb.com/api/json/v1/1/random.php").then(res => res.json())
      );
      const results = await Promise.all(promises);
      const meals = results.map(result => result.meals[0]);
      setRecipes(meals);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to fetch recipes. Please try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const searchRecipes = async () => {
    if (!searchQuery.trim()) {
      fetchRandomRecipes();
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(
        `https://www.themealdb.com/api/json/v1/1/search.php?s=${searchQuery}`
      );
      const data = await response.json();
      setRecipes(data.meals || []);
      
      if (!data.meals) {
        toast({
          title: "No results",
          description: "No recipes found. Try a different search term.",
        });
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to search recipes. Please try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const fetchRecipeDetails = async (id) => {
    try {
      const response = await fetch(
        `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`
      );
      const data = await response.json();
      setSelectedRecipe(data.meals[0]);
      setIsDetailOpen(true);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to fetch recipe details.",
        variant: "destructive",
      });
    }
  };

  const toggleFavorite = (recipe) => {
    const isFavorite = favorites.some(fav => fav.idMeal === recipe.idMeal);
    
    if (isFavorite) {
      setFavorites(favorites.filter(fav => fav.idMeal !== recipe.idMeal));
      toast({
        title: "Removed from favorites",
        description: `${recipe.strMeal} has been removed from your favorites.`,
      });
    } else {
      setFavorites([...favorites, recipe]);
      toast({
        title: "Added to favorites",
        description: `${recipe.strMeal} has been added to your favorites.`,
      });
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      searchRecipes();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/30">
      {/* Header */}
      <header className="bg-card border-b sticky top-0 z-10 shadow-sm">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center gap-3 mb-6">
            <ChefHat className="h-8 w-8 text-primary" />
            <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Recipe Explorer
            </h1>
          </div>

          {/* Search Bar */}
          <div className="flex gap-2 max-w-2xl">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search for recipes (e.g., pasta, chicken, dessert)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyPress={handleKeyPress}
                className="pl-10"
              />
            </div>
            <Button onClick={searchRecipes} disabled={loading}>
              Search
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <Tabs defaultValue="browse" className="w-full">
          <TabsList className="grid w-full max-w-md mx-auto grid-cols-2 mb-8">
            <TabsTrigger value="browse">
              <Search className="h-4 w-4 mr-2" />
              Browse
            </TabsTrigger>
            <TabsTrigger value="favorites">
              <Heart className="h-4 w-4 mr-2" />
              Favorites ({favorites.length})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="browse">
            {loading ? (
              <div className="text-center py-12">
                <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-primary border-t-transparent"></div>
                <p className="mt-4 text-muted-foreground">Loading delicious recipes...</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {recipes.map((recipe) => (
                  <RecipeCard
                    key={recipe.idMeal}
                    recipe={recipe}
                    isFavorite={favorites.some(fav => fav.idMeal === recipe.idMeal)}
                    onToggleFavorite={() => toggleFavorite(recipe)}
                    onClick={() => fetchRecipeDetails(recipe.idMeal)}
                  />
                ))}
              </div>
            )}

            {!loading && recipes.length === 0 && (
              <div className="text-center py-12">
                <ChefHat className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
                <p className="text-xl text-muted-foreground">No recipes found</p>
                <Button onClick={fetchRandomRecipes} className="mt-4">
                  Load Random Recipes
                </Button>
              </div>
            )}
          </TabsContent>

          <TabsContent value="favorites">
            {favorites.length === 0 ? (
              <div className="text-center py-12">
                <Heart className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
                <p className="text-xl text-muted-foreground mb-2">No favorites yet</p>
                <p className="text-sm text-muted-foreground">
                  Start adding recipes to your favorites by clicking the heart icon
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {favorites.map((recipe) => (
                  <RecipeCard
                    key={recipe.idMeal}
                    recipe={recipe}
                    isFavorite={true}
                    onToggleFavorite={() => toggleFavorite(recipe)}
                    onClick={() => fetchRecipeDetails(recipe.idMeal)}
                  />
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </main>

      {/* Recipe Detail Modal */}
      <RecipeDetail
        recipe={selectedRecipe}
        isOpen={isDetailOpen}
        onClose={() => setIsDetailOpen(false)}
      />
    </div>
  );
};

export default Index;
