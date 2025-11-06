module.exports = (sequelize, DataTypes) => {
  const Member = sequelize.define("Member", {
    // MemberID: Integer, Primary Key, Auto-increment
    memberId: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false,
    },
    // Name: String
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    // Email: String
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true, //Enforce unique email addresses
      validate: {
        isEmail: true, //Validate that the email is properly formatted
      },
    },
    // Birthdate: Date
    birthdate: {
      type: DataTypes.DATE,
      allowNull: true, // Birthdate is optional in this example
    },
  });

  return Member;
};