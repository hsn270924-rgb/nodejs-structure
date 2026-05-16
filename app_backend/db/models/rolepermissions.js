module.exports = (sequelize, DataTypes) => {
  const rolepermissions = sequelize.define("role_permissions", {
    role_id: DataTypes.INTEGER,
    permission_id: DataTypes.INTEGER,
  });

  return rolepermissions;
};
