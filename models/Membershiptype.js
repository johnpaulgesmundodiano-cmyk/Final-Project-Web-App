module.exports = (sequelize, DataTypes) => {
  const MembershipType = sequelize.define("MembershipType", {
    // MembershipTypeID: Integer, Primary Key, Auto-increment
    membershipTypeId: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false,
    },
    // Category: String (e.g., "Basic", "Premium")
    category: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  });

  return MembershipType;
};