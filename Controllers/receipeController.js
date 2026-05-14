const recipes=require('../Models/recipeModel')

// Get all recipes (Public - Only Approved)
exports.getAllRecipesController = async (req, res) => {
    console.log("inside getAllRecipesController");
    try {
        const allRecipes = await recipes.find({ status: 'Approved' });
        res.status(200).json(allRecipes);
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: 'Error fetching recipes', error: error.message });
    }
}

// Get all recipes (Admin - All)
exports.getAllRecipesForAdminController = async (req, res) => {
    console.log("inside getAllRecipesForAdminController");
    try {
        const allRecipes = await recipes.find();
        res.status(200).json(allRecipes);
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: 'Error fetching recipes for admin', error: error.message });
    }
}

// add-recipe
exports.addRecipeController = async (req, res) => {
    console.log("inside addRecipeController");
    const { name, ingredients, instructions, prepTimeMinutes, cookTimeMinutes, servings, difficulty, cuisine, caloriesPerServing, image, mealType } = req.body;

    try {
        const existingRecipe = await recipes.findOne({ name });
        if (existingRecipe) {
            res.status(406).json("Recipe already exists in our collection!!!");
        } else {
            const newRecipe = new recipes({
                name, ingredients, instructions, prepTimeMinutes, cookTimeMinutes, servings, difficulty, cuisine, caloriesPerServing, image, mealType, status: 'Pending'
            });
            await newRecipe.save();
            res.status(200).json(newRecipe);
        }
    } catch (err) {
        console.log(err);
        res.status(500).json(err);
    }
}

// get-a-recipe
exports.getARecipeController = async (req, res) => {
    console.log("inside getARecipeController");
    const { id } = req.params;
    try {
        const recipe = await recipes.findById(id);
        res.status(200).json(recipe);
    } catch (err) {
        console.log(err);
        res.status(500).json(err);
    }
}

// update-recipe-status (Admin)
exports.updateRecipeStatusController = async (req, res) => {
    console.log("inside updateRecipeStatusController");
    const { id } = req.params;
    const { status } = req.query;
    try {
        const updatedRecipe = await recipes.findByIdAndUpdate(id, { status }, { new: true });
        res.status(200).json(updatedRecipe);
    } catch (err) {
        console.log(err);
        res.status(500).json(err);
    }
}

// delete-recipe
exports.deleteRecipeController = async (req, res) => {
    console.log("inside deleteRecipeController");
    const { id } = req.params;
    try {
        const deletedRecipe = await recipes.findByIdAndDelete(id);
        res.status(200).json(deletedRecipe);
    } catch (err) {
        console.log(err);
        res.status(500).json(err);
    }
}

// add-review
exports.addReviewController = async (req, res) => {
    console.log("inside addReviewController");
    const { id } = req.params;
    const { name, rating, message } = req.body;
    try {
        const recipe = await recipes.findById(id);
        recipe.reviews.push({ name, rating, message, date: new Date() });
        await recipe.save();
        res.status(200).json(recipe);
    } catch (err) {
        res.status(401).json(err);
    }
}
