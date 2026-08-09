import { useState, useEffect, useContext } from 'react';
import { Box, Typography, Card, CardContent, Table, TableBody, TableCell, TableHead, TableRow, Tabs, Tab, CircularProgress, Button } from '@mui/material';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

export default function AdminPanel() {
  const { user, loading: authLoading } = useContext(AuthContext) || {};
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState(0);
  
  const [users, setUsers] = useState<any[]>([]);
  const [feedbacks, setFeedbacks] = useState<any[]>([]);
  const [promotions, setPromotions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);

  useEffect(() => {
    if (!authLoading && user?.role !== 'admin') {
      navigate('/dashboard');
    }
  }, [user, authLoading, navigate]);

  useEffect(() => {
    if (user?.role === 'admin') {
      fetchData();
    }
  }, [user, activeTab]);

  const fetchData = async () => {
    setLoading(true);
    try {
      if (activeTab === 0) {
        const [resUsers, resPromotions] = await Promise.all([
          api.get('/admin/users'),
          api.get('/admin/promotions')
        ]);
        setUsers(resUsers.data);
        setPromotions(resPromotions.data);
      } else if (activeTab === 1) {
        const res = await api.get('/admin/feedback');
        setFeedbacks(res.data);
      } else if (activeTab === 2) {
        const res = await api.get('/admin/promotions');
        setPromotions(res.data);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handlePromote = async (userId: number) => {
    setActionLoading(true);
    try {
      await api.post(`/admin/users/${userId}/promote-init`);
      alert("Promotion initiated. User must accept the OTP sent to their email.");
    } catch (err: any) {
      alert(err.response?.data?.detail || "Error initiating promotion.");
    } finally {
      setActionLoading(false);
    }
  };





  if (authLoading || user?.role !== 'admin') return <Box sx={{ p: 4 }}><CircularProgress /></Box>;

  return (
    <Box sx={{ flexGrow: 1, p: { xs: 2, md: 4 }, maxWidth: 1400, mx: 'auto' }}>
      <Typography variant="h3" color="primary" sx={{ fontWeight: 800, mb: 1, letterSpacing: '-0.025em' }}>
        Admin Dashboard
      </Typography>
      
      <Card sx={{ mb: 4, display: 'flex', alignItems: 'center', p: 2, bgcolor: 'background.paper', boxShadow: 1 }}>
        <Box sx={{ 
          width: 64, height: 64, 
          borderRadius: '50%', 
          background: 'linear-gradient(135deg, #42A5F5 0%, #1E88E5 100%)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: 'white', fontWeight: 800, fontSize: 24, mr: 3,
          boxShadow: '0 4px 12px rgba(30, 136, 229, 0.3)'
        }}>
          {user?.name ? user.name.charAt(0).toUpperCase() : 'A'}
        </Box>
        <Box>
          <Typography variant="h6" sx={{ fontWeight: 700 }}>{user?.name || 'Administrator'}</Typography>
          <Typography variant="body2" color="text.secondary">{user?.email || 'admin@example.com'}</Typography>
          <Typography variant="caption" sx={{ mt: 0.5, display: 'inline-block', px: 1, py: 0.5, bgcolor: 'primary.50', color: 'primary.main', borderRadius: 1, fontWeight: 700 }}>
            Role: {user?.role?.toUpperCase()}
          </Typography>
        </Box>
      </Card>

      <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 3 }}>
        <Tabs value={activeTab} onChange={(_, val) => setActiveTab(val)}>
          <Tab label="User Management" />
          <Tab label="Feedback Regularization" />
          <Tab label="Admin Promotions" />
        </Tabs>
      </Box>

      {loading ? (
        <CircularProgress />
      ) : (
        <>
          {activeTab === 0 && (
            <Card>
              <CardContent>
                <Table>
                  <TableHead>
                    <TableRow>
                      <TableCell>ID</TableCell>
                      <TableCell>Name</TableCell>
                      <TableCell>Email</TableCell>
                      <TableCell>Role</TableCell>
                      <TableCell>Actions</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {users.map((u) => (
                      <TableRow key={u.id}>
                        <TableCell>{u.id}</TableCell>
                        <TableCell>{u.name}</TableCell>
                        <TableCell>{u.email}</TableCell>
                        <TableCell>{u.role}</TableCell>
                        <TableCell>
                          {(() => {
                            const hasCompletedPromotion = promotions.some(p => p.user_id === u.id && p.status === 'completed');
                            if (u.role === 'admin' || hasCompletedPromotion) {
                              return (
                                <Typography variant="body2" sx={{ color: 'success.main', fontWeight: 700 }}>
                                  Promoted
                                </Typography>
                              );
                            }
                            return (
                              <Button 
                                variant="outlined" 
                                size="small" 
                                disabled={actionLoading}
                                onClick={() => handlePromote(u.id)}
                              >
                                Promote to Admin
                              </Button>
                            );
                          })()}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          )}



          {activeTab === 1 && (
            <Card>
              <CardContent>
                <Table>
                  <TableHead>
                    <TableRow>
                      <TableCell>ID</TableCell>
                      <TableCell>User ID</TableCell>
                      <TableCell>Message</TableCell>
                      <TableCell>Rating</TableCell>
                      <TableCell>Date</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {feedbacks.map((f) => (
                      <TableRow key={f.id}>
                        <TableCell>{f.id}</TableCell>
                        <TableCell>{f.user_id}</TableCell>
                        <TableCell>{f.message}</TableCell>
                        <TableCell>{f.rating !== null ? f.rating + '/5' : 'N/A'}</TableCell>
                        <TableCell>{new Date(f.created_at).toLocaleDateString()}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          )}

          {activeTab === 2 && (
            <Card>
              <CardContent>
                <Table>
                  <TableHead>
                    <TableRow>
                      <TableCell>ID</TableCell>
                      <TableCell>Target User</TableCell>
                      <TableCell>Status</TableCell>
                      <TableCell>Date</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {promotions.map((p) => (
                      <TableRow key={p.id}>
                        <TableCell>{p.id}</TableCell>
                        <TableCell>{p.user?.email}</TableCell>
                        <TableCell>
                          <Typography variant="body2" color={p.status === 'completed' ? 'success.main' : 'warning.main'}>
                            {p.status.toUpperCase()}
                          </Typography>
                        </TableCell>
                        <TableCell>{new Date(p.created_at).toLocaleDateString()}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          )}
        </>
      )}
    </Box>
  );
}
