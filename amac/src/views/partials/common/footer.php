<!--   Core JS Files   -->
  <script src="<?= $base_url ?>/public/js/main/core/jquery-3.7.1.min.js"></script>
  <script src="<?= $base_url ?>/public/js/main/core/popper.min.js"></script>
  <script src="<?= $base_url ?>/public/js/main/core/bootstrap.min.js"></script>

  <!-- jQuery Scrollbar -->
  <script src="<?= $base_url ?>/public/js/main/plugin/jquery-scrollbar/jquery.scrollbar.min.js"></script>

  <!-- Chart JS -->
  <script src="<?= $base_url ?>/public/js/main/plugin/chart.js/chart.min.js"></script>

  <!-- jQuery Sparkline -->
  <script src="<?= $base_url ?>/public/js/main/plugin/jquery.sparkline/jquery.sparkline.min.js"></script>

  <!-- Chart Circle -->
  <script src="<?= $base_url ?>/public/js/main/plugin/chart-circle/circles.min.js"></script>

  <!-- Datatables -->
  <script src="<?= $base_url ?>/public/js/main/plugin/datatables/datatables.min.js"></script>

  <!-- Bootstrap Notify -->
  <script src="<?= $base_url ?>/public/js/main/plugin/bootstrap-notify/bootstrap-notify.min.js"></script>

  <!-- jQuery Vector Maps -->
  <script src="<?= $base_url ?>/public/js/main/plugin/jsvectormap/jsvectormap.min.js"></script>
  <script src="<?= $base_url ?>/public/js/main/plugin/jsvectormap/world.js"></script>

  <!-- Sweet Alert -->
  <script src="<?= $base_url ?>/public/js/main/plugin/sweetalert/sweetalert.min.js"></script>

  <!-- Kaiadmin JS -->
  <script src="<?= $base_url ?>/public/js/main/kaiadmin.min.js"></script>

  <!-- Kaiadmin DEMO methods, don't include it in your project! -->
  <script src="<?= $base_url ?>/public/js/main/setting-demo.js"></script>
  <script src="<?= $base_url ?>/public/js/main/demo.js"></script>
  <script>
    $("#lineChart").sparkline([102, 109, 120, 99, 110, 105, 115], {
      type: "line",
      height: "70",
      width: "100%",
      lineWidth: "2",
      lineColor: "#177dff",
      fillColor: "rgba(23, 125, 255, 0.14)",
    });

    $("#lineChart2").sparkline([99, 125, 122, 105, 110, 124, 115], {
      type: "line",
      height: "70",
      width: "100%",
      lineWidth: "2",
      lineColor: "#f3545d",
      fillColor: "rgba(243, 84, 93, .14)",
    });

    $("#lineChart3").sparkline([105, 103, 123, 100, 95, 105, 115], {
      type: "line",
      height: "70",
      width: "100%",
      lineWidth: "2",
      lineColor: "#ffa534",
      fillColor: "rgba(255, 165, 52, .14)",
    });
  </script>
</body>

</html>