import db from "../config/database.js";

export const getDashboardData = async (req, res, next) => {
  try {
    const [projectStats] = await db.execute(`
      SELECT
        COUNT(*) AS totalProjects,
        SUM(CASE WHEN status = 'Ongoing' THEN 1 ELSE 0 END) AS activeProjects,
        SUM(CASE WHEN status = 'Completed' THEN 1 ELSE 0 END) AS completedProjects,
        SUM(CASE WHEN status = 'Planned' THEN 1 ELSE 0 END) AS plannedProjects,
        ROUND(AVG(progress), 0) AS averageProgress
      FROM projects
    `);

    const [userStats] = await db.execute(`
      SELECT COUNT(*) AS totalUsers
      FROM users
    `);

    const [activityStats] = await db.execute(`
      SELECT COUNT(*) AS totalActivities
      FROM activities
    `);

    const [impactStats] = await db.execute(`
      SELECT metric_name, SUM(metric_value) AS totalValue, unit
      FROM environmental_metrics
      GROUP BY metric_name, unit
    `);

    const [recentActivities] = await db.execute(`
      SELECT
        a.id,
        a.title,
        a.description,
        a.activity_date,
        p.name AS project_name
      FROM activities a
      LEFT JOIN projects p ON a.project_id = p.id
      ORDER BY a.created_at DESC
      LIMIT 5
    `);

    res.status(200).json({
      success: true,
      dashboard: {
        projects: projectStats[0],
        totalUsers: userStats[0].totalUsers,
        totalActivities: activityStats[0].totalActivities,
        environmentalImpact: impactStats,
        recentActivities
      }
    });
  } catch (error) {
    next(error);
  }
};