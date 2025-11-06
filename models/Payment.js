module.exports = (sequelize, DataTypes) => {
  const Payment = sequelize.define("Payment", {
    // PaymentID: Integer, Primary Key, Auto-increment
    paymentId: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false,
    },
    // MemberID: Integer, Foreign Key
    memberId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      // You'll likely want to add a foreign key constraint here
      // to link to the Member table.  See the "Associations"
      // section below for how to do that.
    },
    // PaymentMethod: String (e.g., "Credit Card", "PayPal")
    paymentMethod: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  });

  // Associations (define the relationship with the Member model)
  Payment.associate = (models) => {
    Payment.belongsTo(models.Member, {
      foreignKey: 'memberId',
      as: 'member' // Optional alias for the association
    });
  };

  return Payment;
};