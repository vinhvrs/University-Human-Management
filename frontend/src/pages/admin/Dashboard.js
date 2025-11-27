import React, { useState, useEffect } from 'react';
import Layout from '../../components/Layout';
import Card from '../../components/Card';
import { userAPI, topicAPI, registrationAPI } from '../../utils/api';
import { FaUsers, FaBook, FaClipboardList, FaChartLine, FaCog, FaBell, FaUsersCog } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    users: {},
    topics: {},
    registrations: {}
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStatistics();
  }, []);

  const fetchStatistics = async () => {
    try {
      const [usersRes, topicsRes, registrationsRes] = await Promise.all([
        userAPI.getStatistics(),
        topicAPI.getStatistics(),
        registrationAPI.getStatistics()
      ]);
      setStats({
        users: usersRes.data.data,
        topics: topicsRes.data.data,
        registrations: registrationsRes.data.data
      });
    } catch (error) {
      console.error('Error fetching statistics:', error);
    } finally {
      setLoading(false);
    }
  };

  const menuItems = [
    { path: '/admin', icon: <FaChartLine />, label: 'Tổng quan' },
    { path: '/admin/users', icon: <FaUsers />, label: 'Tất cả người dùng' },
    { path: '/admin/students', icon: <FaUsers />, label: 'Sinh viên' },
    { path: '/admin/lecturers', icon: <FaUsersCog />, label: 'Giảng viên' },
    { path: '/admin/topics', icon: <FaBook />, label: 'Quản lý đề tài' },
    { path: '/admin/periods', icon: <FaClipboardList />, label: 'Đợt đăng ký' },
    { path: '/admin/registrations', icon: <FaClipboardList />, label: 'Duyệt đăng ký' },
    { path: '/notifications', icon: <FaBell />, label: 'Thông báo' },
    { path: '/profile', icon: <FaUsersCog />, label: 'Hồ sơ' }
  ];

  return (
    <Layout menuItems={menuItems}>
      <h1 style={{ marginBottom: '30px', color: 'var(--text-color)' }}>Tổng quan hệ thống</h1>

      {loading ? (
        <p>Đang tải...</p>
      ) : (
        <>
          {/* User Statistics */}
          <div style={{ marginBottom: '30px' }}>
            <h2 style={{ marginBottom: '15px', fontSize: '18px', color: 'var(--text-color)' }}>Thống kê người dùng</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '20px' }}>
              <Card className="stat-card">
                <div className="icon" style={{ color: '#2563eb' }}>
                  <FaUsers />
                </div>
                <div className="value">{stats.users.total_users || 0}</div>
                <div className="label">Tổng người dùng</div>
              </Card>
              
              <Card className="stat-card">
                <div className="icon" style={{ color: '#ef4444' }}>
                  <FaUsers />
                </div>
                <div className="value">{stats.users.active_users || 0}</div>
                <div className="label">Đang hoạt động</div>
              </Card>

              <Card className="stat-card">
                <div className="icon" style={{ color: '#25eb46ff' }}>
                  <FaBook />
                </div>
                <div className="value">{stats.topics.total_topics || 0}</div>
                <div className="label">Tổng đề tài</div>
              </Card>

              <Card className="stat-card">
                <div className="icon" style={{ color: '#deeb25ff' }}>
                  <FaClipboardList />
                </div>
                <div className="value">{stats.registrations.total_registrations || 0}</div>
                <div className="label">Tổng đăng ký</div>
              </Card>
            </div>
          </div>

          {/* Quick Actions */}
          <div>
            <h2 style={{ marginBottom: '15px', fontSize: '18px', color: 'var(--text-color)' }}>Thao tác nhanh</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '15px' }}>
              <Link to="/admin/users" style={{ textDecoration: 'none' }}>
                <Card className="action-card" style={{ cursor: 'pointer', transition: 'transform 0.2s' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                    <FaUsers style={{ fontSize: '32px', color: '#2563eb' }} />
                    <div>
                      <h4 style={{ marginBottom: '5px' }}>Tất cả người dùng</h4>
                      <p style={{ fontSize: '14px', color: 'var(--text-light)' }}>Thêm, sửa, xóa tài khoản</p>
                    </div>
                  </div>
                </Card>
              </Link>

              <Link to="/admin/students" style={{ textDecoration: 'none' }}>
                <Card className="action-card" style={{ cursor: 'pointer', transition: 'transform 0.2s' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                    <FaUsers style={{ fontSize: '32px', color: '#3b82f6' }} />
                    <div>
                      <h4 style={{ marginBottom: '5px' }}>Quản lý sinh viên</h4>
                      <p style={{ fontSize: '14px', color: 'var(--text-light)' }}>Xem và quản lý sinh viên</p>
                    </div>
                  </div>
                </Card>
              </Link>
              
              <Link to="/admin/lecturers" style={{ textDecoration: 'none' }}>
                <Card className="action-card" style={{ cursor: 'pointer', transition: 'transform 0.2s' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                    <FaUsersCog style={{ fontSize: '32px', color: '#6366f1' }} />
                    <div>
                      <h4 style={{ marginBottom: '5px' }}>Quản lý giảng viên</h4>
                      <p style={{ fontSize: '14px', color: 'var(--text-light)' }}>Xem và quản lý giảng viên</p>
                    </div>
                  </div>
                </Card>
              </Link>

              <Link to="/admin/topics" style={{ textDecoration: 'none' }}>
                <Card className="action-card" style={{ cursor: 'pointer', transition: 'transform 0.2s' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                    <FaBook style={{ fontSize: '32px', color: '#10b981' }} />
                    <div>
                      <h4 style={{ marginBottom: '5px' }}>Quản lý đề tài</h4>
                      <p style={{ fontSize: '14px', color: 'var(--text-light)' }}>Xem và quản lý đề tài</p>
                    </div>
                  </div>
                </Card>
              </Link>
            </div>
          </div>
        </>
      )}
    </Layout>
  );
};

export default AdminDashboard;

