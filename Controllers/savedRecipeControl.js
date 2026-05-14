const savedRecipes = require('../Models/saveRecipeModel')

// save-recipe
exports.addSavedRecipeController = async (req, res) => {
    console.log("inside addSavedRecipeController");
    const { recipeId, name, image } = req.body;
    const userId = req.userId; // get from jwtMiddleware

    try {
        const existingRecipe = await savedRecipes.findOne({ recipeId, userId });
        if (existingRecipe) {
            res.status(406).json("Recipe already saved in your collection!");
        } else {
            const newSavedRecipe = new savedRecipes({ recipeId, userId, name, image });
            await newSavedRecipe.save();
            res.status(200).json(newSavedRecipe);
        }
    } catch (err) {
        res.status(401).json(err);
    }
}

// get-user-saved-recipes
exports.getUserSavedRecipesController = async (req, res) => {
    console.log("inside getUserSavedRecipesController");
    const userId = req.userId;
    try {
        const userSavedRecipes = await savedRecipes.find({ userId });
        res.status(200).json(userSavedRecipes);
    } catch (err) {
        res.status(401).json(err);
    }
}

// remove-saved-recipe
exports.removeSavedRecipeController = async (req, res) => {
    console.log("inside removeSavedRecipeController");
    const { id } = req.params;
    try {
        const removedRecipe = await savedRecipes.findByIdAndDelete(id);
        res.status(200).json(removedRecipe);
    } catch (err) {
        res.status(401).json(err);
    }
}
