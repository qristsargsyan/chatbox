/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/
import Modal from './Modal';
import { useUI, useUser } from '@/lib/state';
import { armenianStrings } from '@/lib/translations';

export default function UserSettings() {
  const { name, info, setName, setInfo } = useUser();
  const { setShowUserConfig } = useUI();

  function updateClient() {
    setShowUserConfig(false);
  }

  return (
    <Modal onClose={() => setShowUserConfig(false)}>
      <div className="userSettings">
        <p>{armenianStrings.userSettingsDescription}</p>

        <form
          onSubmit={e => {
            e.preventDefault();
            setShowUserConfig(false);
            updateClient();
          }}
        >
          <p>{armenianStrings.userSettingsOptionalInfo}</p>

          <div>
            <p>{armenianStrings.yourName}</p>
            <input
              type="text"
              name="name"
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder={armenianStrings.yourNamePlaceholder}
            />
          </div>

          <div>
            <p>{armenianStrings.yourInfo}</p>
            <textarea
              rows={3}
              name="info"
              value={info}
              onChange={e => setInfo(e.target.value)}
              placeholder={armenianStrings.yourInfoPlaceholder}
            />
          </div>

          <button className="button primary">{armenianStrings.letsGo}</button>
        </form>
      </div>
    </Modal>
  );
}
