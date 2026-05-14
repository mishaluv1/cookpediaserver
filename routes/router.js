const express=require('express')

const recipeController=require('../Controllers/receipeController')
const testimonyController=require('../Controllers/testimonyControl')
const router=new express.Router()
const userController=require('../Controllers/userController')
const jwtMiddleware = require('../Middlewares/jwtMiddleware')
const savedRecipeController = require('../Controllers/savedRecipeControl')

// route for get all recipes
router.get('/get-allRecipes',recipeController.getAllRecipesController)

// add-testimony
router.post('/add-testimony',testimonyController.addTestimonyController)

// add user
router.post('/add-user',userController.addUserController)

// login
router.post('/login',userController.loginController)

// get all users (admin)
router.get('/get-all-users', jwtMiddleware, userController.getAllUsersController)

// update user status (admin)
router.patch('/user/:id/status', jwtMiddleware, userController.updateUserStatusController)

// add-recipe
router.post('/add-recipe', jwtMiddleware, recipeController.addRecipeController)

// get a recipe
router.get('/recipe/:id/view', recipeController.getARecipeController)

// get all recipes (admin)
router.get('/get-all-recipes-admin', jwtMiddleware, recipeController.getAllRecipesForAdminController)

// update recipe status (admin)
router.patch('/recipe/:id/status', jwtMiddleware, recipeController.updateRecipeStatusController)

// delete recipe (admin)
router.delete('/recipe/:id/delete', jwtMiddleware, recipeController.deleteRecipeController)

// add review
router.post('/recipe/:id/review', recipeController.addReviewController)

// save recipe
router.post('/recipe/save', jwtMiddleware, savedRecipeController.addSavedRecipeController)

// get user saved recipes
router.get('/get-saved-recipes', jwtMiddleware, savedRecipeController.getUserSavedRecipesController)

// remove saved recipe
router.delete('/recipe/:id/remove-saved', jwtMiddleware, savedRecipeController.removeSavedRecipeController)

// get all approved testimonials
router.get('/get-approved-testimonials', testimonyController.getAllApprovedTestimonialsController)

// get all testimonials (admin)
router.get('/get-all-testimonials', jwtMiddleware, testimonyController.getAllTestimonialsController)

// update testimony status (admin)
router.patch('/testimony/:id/status', jwtMiddleware, testimonyController.updateTestimonyStatusController)

module.exports=router