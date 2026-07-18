export async function up(queryInterface, Sequelize) {
  await queryInterface.createTable("users", {
    id: {
      type: Sequelize.BIGINT.UNSIGNED,
      autoIncrement: true,
      primaryKey: true,
    },

    name: {
      type: Sequelize.STRING(100),
      allowNull: false,
    },

    email: {
      type: Sequelize.STRING(255),
      allowNull: false,
      unique: true,
    },

    password: {
      type: Sequelize.STRING(255),
      allowNull: false,
    },

    phone: {
      type: Sequelize.STRING(20),
      unique: true,
    },

    role: {
      type: Sequelize.ENUM("USER", "ADMIN"),
      defaultValue: "USER",
    },

    is_verified: {
      type: Sequelize.BOOLEAN,
      defaultValue: false,
    },

    status: {
      type: Sequelize.ENUM("ACTIVE", "INACTIVE", "BLOCKED"),
      defaultValue: "ACTIVE",
    },

    created_at: {
      type: Sequelize.DATE,
      allowNull: false,
    },

    updated_at: {
      type: Sequelize.DATE,
      allowNull: false,
    },
  });
}

export async function down(queryInterface) {
  await queryInterface.dropTable("users");
}