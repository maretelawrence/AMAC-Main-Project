<?php
include_once 'config.php';

$apiUrl = API_BASE_URL . "/all-auctions-admin";

$auctions = [];

try {
  $response = file_get_contents($apiUrl);
  $data = json_decode($response, true);

  if ($data) {
    // Merge all categories into one array for table display
    $categories = ['active', 'scheduled', 'previous', 'canceled'];
    foreach ($categories as $cat) {
      if (isset($data[$cat]) && is_array($data[$cat])) {
        foreach ($data[$cat] as $auction) {
          $auction['status'] = ucfirst($cat); // Add status field for table
          $auctions[] = $auction;
        }
      }
    }
  }
} catch (Exception $e) {
  $auctions = [];
}
?>

<div class="container">
  <div class="page-inner">
    <div class="col-md-12">
      <div class="card">
        <div class="card-header">
          <h4 class="card-title">All Auctions (Total: <?= count($auctions) ?>)</h4>
        </div>

        <div class="card-body">
          <div class="table-responsive">
            <table id="auctions-datatables" class="display table table-striped table-hover">
              <thead>
                <tr>
                  <th>Auction Title</th>
                  <th>Status</th>
                  <th>Start Time</th>
                  <th>Current Bid</th>
                  <th>Quantity</th>
                  <th>Created At</th>
                </tr>
              </thead>
              <tbody>
                <?php if (!empty($auctions)): ?>
                  <?php foreach ($auctions as $auction): ?>
                    <tr>
                      <td><?= htmlspecialchars($auction['title'] ?? $auction['name'] ?? 'Coffee Auction') ?></td>
                      <td><?= htmlspecialchars($auction['status'] ?? '') ?></td>
                      <td>
                        <?php
                        $start = $auction['startTime'] ?? null;
                        if (is_array($start) && isset($start['_seconds'])) {
                          echo date("Y-m-d H:i:s", $start['_seconds']);
                        } elseif (is_string($start)) {
                          echo htmlspecialchars($start);
                        } else {
                          echo "—";
                        }
                        ?>
                      </td>
                      <td><?= htmlspecialchars($auction['currentBid'] ?? '') ?></td>
                      <td><?= htmlspecialchars($auction['quantity'] ?? '—') ?></td>
                      <td>
                        <?php
                        $created = $auction['createdAt'] ?? null;
                        if (is_array($created) && isset($created['_seconds'])) {
                          echo date("Y-m-d H:i:s", $created['_seconds']);
                        } elseif (is_string($created)) {
                          echo htmlspecialchars($created);
                        } else {
                          echo "—";
                        }
                        ?>
                      </td>
                    </tr>
                  <?php endforeach; ?>
                <?php else: ?>
                  <tr>
                    <td colspan="6" class="text-center text-danger">No auctions found.</td>
                  </tr>
                <?php endif; ?>
              </tbody>
              <tfoot>
                <tr>
                  <th>Auction Title</th>
                  <th>Status</th>
                  <th>Start Time</th>
                  <th>Current Bid</th>
                  <th>Quantity</th>
                  <th>Created At</th>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>

<script>
  document.addEventListener("DOMContentLoaded", function () {
    $('#auctions-datatables').DataTable();
  });
</script>