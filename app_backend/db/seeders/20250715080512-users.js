"use strict";

const bcrypt = require("bcrypt");

module.exports = {
  async up(queryInterface, Sequelize) {
    const passwordHash = await bcrypt.hash("abc123", 10);

    await queryInterface.bulkInsert("users", [
      {
        first_name: "Muhammad",
        last_name: "Hassaan",
        email: "hassaan@mmcgbl.com",
        password: passwordHash,
        role_id: 1, // 👈 Assign Admin Role (make sure role_id=1 is admin)
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ]);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete("users", { email: "hassaan@mmcgbl.com" });
  },
};
