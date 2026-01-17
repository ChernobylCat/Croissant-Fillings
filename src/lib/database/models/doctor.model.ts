import mongoose, { model, models, Schema } from "mongoose";

const DoctorSchema = new Schema({
  name: {
    type: String,
    required: true,
    unique: true,
  },
  address: {
    type: String,
  },
  hospitals: [{ type: mongoose.Schema.Types.ObjectId, ref: "Hospital" }],
});

const DoctorModel = models?.Doctor || model("Doctor", DoctorSchema);

export default DoctorModel;
