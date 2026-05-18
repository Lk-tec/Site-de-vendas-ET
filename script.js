// script.js
document.addEventListener('DOMContentLoaded', function() {
    const contactModal = document.getElementById('contactModal');
    if (contactModal) {
        contactModal.addEventListener('show.bs.modal', function(event) {
            // Botão que ativou o modal
            const button = event.relatedTarget;
            
            // Extrai a informação do atributo 'data-product' do botão
            const productName = button.getAttribute('data-product');
            
            // Atualiza o valor do campo de input dentro do modal
            const modalBodyInput = contactModal.querySelector('.modal-body #modalProductName');
            modalBodyInput.value = productName;
        });
    }
});