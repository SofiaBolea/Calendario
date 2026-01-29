export const TaskModal = ({ open, onClose, children }: any) => {
	if (!open) return null

	return (
		<div className="modal-backdrop">
			<div className="task-modal">
				{children}
				<div style={{ marginTop: 12 }}>
					<button onClick={onClose} className="btn btn-secondary">Cerrar</button>
				</div>
			</div>
		</div>
	)
}