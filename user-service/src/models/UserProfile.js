import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";

const UserProfile = sequelize.define(
  "UserProfile",
  {
    id: {
      type: DataTypes.BIGINT.UNSIGNED,
      autoIncrement: true,
      primaryKey: true,
    },
    user_id: {
        type: DataTypes.BIGINT.UNSIGNED,
        allowNull: false,
    },
    name: {
      type: DataTypes.STRING(100),
      allowNull: false,
      validate: {
        notEmpty: true,
      },
    },
    profile_picture: {
        type: DataTypes.STRING(200),    
        allowNull: true,    
    }
  },
  {
    tableName: "user_profiles",

    timestamps: true,

    createdAt: "created_at",

    updatedAt: "updated_at",

    underscored: true,

  }
);

export default UserProfile;