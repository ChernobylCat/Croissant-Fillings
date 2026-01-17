import mongoose, { model, models, Schema } from "mongoose";

const HospitalSchema = new Schema({
  name: {
    type: String,
    required: true,
    unique: true,
  },
  address: {
    type: String,
  },
  doctors: [{ type: mongoose.Schema.Types.ObjectId, ref: "Doctor" }],
});

const HospitalModel = models?.Hospital || model("Hospital", HospitalSchema);

export default HospitalModel;
