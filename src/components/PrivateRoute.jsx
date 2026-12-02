import { useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import { Loader2 } from 'lucide-react';
import { getIdTokenResult } from 'firebase/auth';
import { useAuth } from '../context/auth';

export default function PrivateRoute({ children }) {
    const { currentUser, loading } = useAuth();
    const [adminCheck, setAdminCheck] = useState(null);

    useEffect(() => {
        let isCurrent = true;

        if (!currentUser) {
            return undefined;
        }

        getIdTokenResult(currentUser)
            .then(({ claims }) => {
                if (isCurrent) {
                    setAdminCheck({ uid: currentUser.uid, isAdmin: claims.admin === true });
                }
            })
            .catch((error) => {
                console.error('Unable to verify admin access', error);
                if (isCurrent) setAdminCheck({ uid: currentUser.uid, isAdmin: false });
            });

        return () => {
            isCurrent = false;
        };
    }, [currentUser]);

    const isCheckingAdmin = currentUser && adminCheck?.uid !== currentUser.uid;

    if (loading || isCheckingAdmin) {
        return (
            <div className="flex h-[calc(100vh-4rem)] items-center justify-center">
                <Loader2 className="h-8 w-8 animate-spin text-primary-600" />
            </div>
        );
    }

    if (!currentUser) return <Navigate to="/login" replace />;
    return adminCheck?.isAdmin ? children : <Navigate to="/" replace />;
}
