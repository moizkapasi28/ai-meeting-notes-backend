import bcrypt from "bcrypt";

//Helper Function to hash password
export const hashPassword = async (password: string): Promise<string> => {
  const salt = await bcrypt.genSalt(12);
  return bcrypt.hash(password, salt);
};

//Helper function to compare hashedPassword and password given by user
export const comparePassword = async (
  hashedpassword: string,
  password: string,
): Promise<boolean> => {
  return bcrypt.compare(password, hashedpassword);
};
