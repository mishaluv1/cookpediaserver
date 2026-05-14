const testimonials=require('../Models/testimonyModel')

// add-testimony


exports.addTestimonyController=async(req,res)=>{
    console.log("inside addTestimonyController");

    const {name,email,message}=req.body

    try{
        const newTestimonials=new testimonials({name,email,message})
        await newTestimonials.save()
        res.status(200).json(newTestimonials)

    }catch(err){
        res.status(401).json(err)
    }    
}
// get all approved testimonials
exports.getAllApprovedTestimonialsController = async (req, res) => {
    console.log("inside getAllApprovedTestimonialsController");
    try {
        const approvedTestimonials = await testimonials.find({ status: "Approved" });
        res.status(200).json(approvedTestimonials);
    } catch (err) {
        res.status(401).json(err);
    }
}

// get all testimonials (for admin)
exports.getAllTestimonialsController = async (req, res) => {
    console.log("inside getAllTestimonialsController");
    try {
        const allTestimonials = await testimonials.find();
        res.status(200).json(allTestimonials);
    } catch (err) {
        res.status(401).json(err);
    }
}

// update testimony status
exports.updateTestimonyStatusController = async (req, res) => {
    console.log("inside updateTestimonyStatusController");
    const { id } = req.params;
    const { status } = req.query; // get status from query params
    try {
        const updatedTestimony = await testimonials.findByIdAndUpdate(id, { status }, { new: true });
        res.status(200).json(updatedTestimony);
    } catch (err) {
        res.status(401).json(err);
    }
}
