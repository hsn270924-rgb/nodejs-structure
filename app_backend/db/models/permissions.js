module.exports = (sequelize, DataTypes) => {
  const permissions = sequelize.define("permissions", {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    name: { type: DataTypes.STRING, unique: true, allowNull: false },
  });

  permissions.associate = (models) => {
    permissions.belongsToMany(models.roles, {
      through: "role_permissions",
      foreignKey: "permission_id",
    });
  };

  return permissions;
};
