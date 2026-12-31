import { useState } from "react";
import { useNavigate , useOutletContext } from "react-router";

function RevokeCard({ user, onSuccess, onClose }) {
    const [revokeError, setRevokeError] = useState("");

    const {setUser, token, setToken, api} = useOutletContext();
    const navigate = useNavigate();

    const HandleRevokeAccess = async () => {
        try {
            const response = await fetch(`${api}/admin/role/${user.id}`, {
                method: "PUT",
                headers: {Authorization: `Bearer ${token}`}
            });

            if (response.status === 401) {
                localStorage.removeItem("token");
                setToken(null);
                setUser(null);
                navigate("/login", { replace: true });
                return;
            }

            if (!response.ok) {
                throw new Error("Failed to revoke user's access.");
            }

            onSuccess();

        } catch (error) {
            console.error("Error revoking user access:", err);
            setRevokeError(err.message);
        }
    }

    return (
        <div className="revokeCardContainer">
            <div className="revokeCard">
                <p>Are you sure you want to revoke {user.name}'s access?</p>
                <div className="button-container">
                    <button type="button" onClick={onClose} >Cancel</button>
                    <button type="button" onClick={HandleRevokeAccess} >Confirm</button>
                </div>
                <p>{revokeError && "Error revoking user's access"}</p>
            </div>
        </div>
    )
}

export default RevokeCard