// Define the model for the OnlineForm entity
module.exports = (sequelize, DataTypes) => {
  const OnlineForm = sequelize.define("OnlineForm", {
    // FormID: Integer, Primary Key, Auto-increment
    formId: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false, //Ensures that the FormId cannot be null
    },
    // FormName: String
    formName: {
      type: DataTypes.STRING,
      allowNull: false, //Ensures that the FormName cannot be null
    },
    // DateApplied: Date and Time
    dateApplied: {
      type: DataTypes.DATE,
      allowNull: false, //Ensures that the DateApplied cannot be null
    },
  });

  return OnlineForm;
};