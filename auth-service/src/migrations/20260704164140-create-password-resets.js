'use strict';

export async function up(queryInterface, Sequelize) {
  await queryInterface.createTable('password_resets', {
    id: {
      type: Sequelize.BIGINT.UNSIGNED,
      autoIncrement: true,
      primaryKey: true,
    },

    user_id: {
      type: Sequelize.BIGINT.UNSIGNED,
      allowNull: false,
      references: {
        model: 'users',
        key: 'id',
      },
      onDelete: 'CASCADE',
    },

    token: {
      type: Sequelize.STRING(255),
      allowNull: false,
      unique: true,
    },

    expires_at: {
      type: Sequelize.DATE,
      allowNull: false,
    },

    used: {
      type: Sequelize.BOOLEAN,
      defaultValue: false,
    },

    created_at: {
      type: Sequelize.DATE,
      defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
    },
  });

  await queryInterface.addIndex('password_resets', ['token']);
}

export async function down(queryInterface) {
  await queryInterface.dropTable('password_resets');
}