module.exports = (sequelize, DataTypes) => {
  const roles = sequelize.define("roles", {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    name: { type: DataTypes.STRING, unique: true, allowNull: false },
  });

  //   roles.associate = (models) => {
  //     roles.hasMany(models.users, { foreignKey: "role_id" });
  //     roles.belongsToMany(models.permissions, {
  //       through: "role_permissions",
  //       foreignKey: "role_id",
  //     });
  //   };

  return roles;
};
