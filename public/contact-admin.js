function renderContactAccounts(root) {
  var contact = state.contact || (state.contact = {email: '', accounts: []});
  var accounts = contact.accounts || (contact.accounts = []);
  root.appendChild(articleButton('Add social account', function () {
    accounts.push({platform: 'whatsapp', label: '', account: ''}); renderEditor();
  }));
  accounts.forEach(function (account, index) {
    var card = document.createElement('div');
    card.className = 'item-card';
    var label = document.createElement('label');
    var caption = document.createElement('span');
    caption.textContent = t('Platform');
    var select = document.createElement('select');
    [['whatsapp','WhatsApp'],['facebook','Facebook'],['linkedin','LinkedIn'],['instagram','Instagram']].forEach(function (platform) {
      var option = document.createElement('option');
      option.value = platform[0]; option.textContent = platform[1]; select.appendChild(option);
    });
    select.value = account.platform;
    select.addEventListener('change', function () { account.platform = select.value; });
    label.appendChild(caption); label.appendChild(select); card.appendChild(label);
    renderFields(card, [
      {path: 'contact.accounts.' + index + '.label', label: 'Account display name'},
      {path: 'contact.accounts.' + index + '.account', label: 'Phone number, username or profile URL'}
    ]);
    card.appendChild(articleButton('Remove account', function () { accounts.splice(index, 1); renderEditor(); }));
    root.appendChild(card);
  });
}
