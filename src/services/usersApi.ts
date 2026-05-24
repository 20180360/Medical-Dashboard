import axios from "axios";

export const fetchUsers = async () => {
  const res = await axios.get(
    "https://randomuser.me/api/?results=50&seed=medicalapp"
  );

  return res.data.results.map((user: any, index: number) => ({
    id: index + 1,
    firstName: user.name.first,
    lastName: user.name.last,
    age: user.dob.age,
    gender: user.gender,
    email: user.email,
    phone: user.phone,
    
  }));
};