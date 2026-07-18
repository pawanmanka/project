'use strict';

export async function up(queryInterface, Sequelize) {
  await queryInterface.createTable('user_sessions', {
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

    refresh_token: {
      type: Sequelize.TEXT,
      allowNull: false,
    },

    device: {
      type: Sequelize.STRING(255),
      allowNull: true,
    },

    browser: {
      type: Sequelize.STRING(255),
      allowNull: true,
    },

    os: {
      type: Sequelize.STRING(255),
      allowNull: true,
    },

    ip_address: {
      type: Sequelize.STRING(100),
      allowNull: true,
    },

    login_at: {
      type: Sequelize.DATE,
      defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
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

  await queryInterface.addIndex('user_sessions', ['user_id']);
}

export async function down(queryInterface) {
  await queryInterface.dropTable('user_sessions');
}