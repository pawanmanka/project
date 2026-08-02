export async function up(queryInterface, Sequelize) {
  await queryInterface.bulkInsert(
      "roles",
      [
        {
          name: "Super Admin",
          created_at: new Date(),
          updated_at: new Date(),
        },
        {
          name: "Admin",
          created_at: new Date(),
          updated_at: new Date(),
        },
        {
          name: "User",
          created_at: new Date(),
          updated_at: new Date(),
        },
      ],
      {}
    );
}

export async function down(queryInterface) {
  await queryInterface.bulkDelete(
      "roles",
      {
        name: ["Super Admin", "Admin", "User"],
      },
      {}
    );
}