'use strict';

export async function up(queryInterface, Sequelize) {
  await queryInterface.createTable('refresh_tokens', {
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
      type: Sequelize.TEXT,
      allowNull: false,
    },

    expires_at: {
      type: Sequelize.DATE,
      allowNull: false,
    },

    revoked: {
      type: Sequelize.BOOLEAN,
      defaultValue: false,
    },

    created_at: {
      type: Sequelize.DATE,
      defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
    },
  });

  await queryInterface.addIndex('refresh_tokens', ['user_id']);
}

export async function down(queryInterface) {
  await queryInterface.dropTable('refresh_tokens');
}