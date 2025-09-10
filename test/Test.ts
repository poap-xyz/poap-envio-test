import assert from "assert";
import { 
  TestHelpers,
  AdminUpgradeabilityProxy_AdminAdded
} from "generated";
const { MockDb, AdminUpgradeabilityProxy } = TestHelpers;

describe("AdminUpgradeabilityProxy contract AdminAdded event tests", () => {
  // Create mock db
  const mockDb = MockDb.createMockDb();

  // Creating mock for AdminUpgradeabilityProxy contract AdminAdded event
  const event = AdminUpgradeabilityProxy.AdminAdded.createMockEvent({/* It mocks event fields with default values. You can overwrite them if you need */});

  it("AdminUpgradeabilityProxy_AdminAdded is created correctly", async () => {
    // Processing the event
    const mockDbUpdated = await AdminUpgradeabilityProxy.AdminAdded.processEvent({
      event,
      mockDb,
    });

    // Getting the actual entity from the mock database
    let actualAdminUpgradeabilityProxyAdminAdded = mockDbUpdated.entities.AdminUpgradeabilityProxy_AdminAdded.get(
      `${event.chainId}_${event.block.number}_${event.logIndex}`
    );

    // Creating the expected entity
    const expectedAdminUpgradeabilityProxyAdminAdded: AdminUpgradeabilityProxy_AdminAdded = {
      id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
      account: event.params.account,
    };
    // Asserting that the entity in the mock database is the same as the expected entity
    assert.deepEqual(actualAdminUpgradeabilityProxyAdminAdded, expectedAdminUpgradeabilityProxyAdminAdded, "Actual AdminUpgradeabilityProxyAdminAdded should be the same as the expectedAdminUpgradeabilityProxyAdminAdded");
  });
});
